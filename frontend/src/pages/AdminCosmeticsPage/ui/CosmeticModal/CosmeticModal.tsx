import { useEffect, useState } from "react";
import {
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Upload,
  Button,
  message,
  Image,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadProps } from "antd";
import type { CosmeticItem } from "@/entities/cosmetic";
import {
  useCosmeticTypes,
  useCreateCosmetic,
  useUpdateCosmetic,
} from "@/entities/cosmetic/lib/useAdminCosmetics";
import { DATA_CY } from "@/shared/config";
import { api } from "@/shared/api";
import { convertToWebP } from "@/shared/lib/convertToWebP";

type CustomRequestOptions = Parameters<
  NonNullable<UploadProps["customRequest"]>
>[0];

interface Props {
  isOpen: boolean;
  onClose: () => void;
  editingItem: CosmeticItem | null;
}

export function CosmeticModal({ isOpen, onClose, editingItem }: Props) {
  const [form] = Form.useForm();
  const { data: types } = useCosmeticTypes();
  const [uploading, setUploading] = useState(false);

  const { mutate: createItem, isPending: isCreating } = useCreateCosmetic();
  const { mutate: updateItem, isPending: isUpdating } = useUpdateCosmetic();

  const isEditing = !!editingItem;

  useEffect(() => {
    if (isOpen) {
      if (editingItem) {
        form.setFieldsValue(editingItem);
      } else {
        form.resetFields();
      }
    }
  }, [isOpen, editingItem, form]);

  const handleUpload = async (options: CustomRequestOptions) => {
    const { file, onSuccess, onError } = options;

    if (!(file instanceof File)) {
      onError?.(new Error("Некорректный файл"));
      return;
    }

    setUploading(true);
    try {
      const originalKb = Math.round(file.size / 1024);
      const webpFile = await convertToWebP(file);
      const webpKb = Math.round(webpFile.size / 1024);

      const formData = new FormData();
      formData.append("image", webpFile);

      const { data } = await api.post<{ url: string }>(
        "/admin/upload-image",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } },
      );

      form.setFieldValue("image_url", data.url);
      message.success(
        `Изображение загружено (WebP: ${webpKb} КБ вместо ${originalKb} КБ)`,
      );
      onSuccess?.(data, new XMLHttpRequest());
    } catch (error: unknown) {
      message.error("Ошибка при загрузке изображения");
      onError?.(error as Error);
    } finally {
      setUploading(false);
    }
  };

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (isEditing) {
        updateItem(
          { id: editingItem.id, data: values },
          { onSuccess: onClose },
        );
      } else {
        createItem(values, { onSuccess: onClose });
      }
    });
  };

  const imageUrl = Form.useWatch("image_url", form);

  return (
    <Modal
      title={isEditing ? "Редактировать предмет" : "Создать предмет"}
      open={isOpen}
      onOk={handleOk}
      onCancel={onClose}
      confirmLoading={isCreating || isUpdating}
      okText="Сохранить"
      cancelText="Отмена"
      okButtonProps={{ "data-cy": DATA_CY.admin.cosmetics.SAVE_BTN }}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="name"
          label="Название"
          rules={[{ required: true, message: "Введите название" }]}
        >
          <Input id="form-name" data-cy={DATA_CY.admin.cosmetics.FORM_NAME} />
        </Form.Item>

        <Form.Item
          name="type_id"
          label="Тип"
          rules={[{ required: true, message: "Выберите тип" }]}
        >
          <Select
            id="form-type"
            data-cy={DATA_CY.admin.cosmetics.FORM_TYPE}
            placeholder="Выберите тип"
          >
            {types?.map((type) => (
              <Select.Option key={type.id} value={type.id}>
                {type.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="price"
          label="Цена (монет)"
          rules={[{ required: true, message: "Введите цену" }]}
        >
          <InputNumber
            id="form-price"
            data-cy={DATA_CY.admin.cosmetics.FORM_PRICE}
            min={0.01}
            step={0.01}
            style={{
              width: "100%",
              background: "var(--bg-tertiary)",
              borderColor: "var(--bg-tertiary)",
            }}
          />
        </Form.Item>

        <Form.Item label="Изображение" required>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {imageUrl && (
              <Image
                src={imageUrl}
                alt="Превью"
                width={100}
                style={{
                  borderRadius: "8px",
                  border: "1px solid var(--bg-tertiary)",
                }}
              />
            )}

            <Upload
              customRequest={handleUpload}
              showUploadList={false}
              accept="image/*"
            >
              <Button icon={<UploadOutlined />} loading={uploading}>
                {imageUrl ? "Заменить картинку" : "Загрузить картинку"}
              </Button>
            </Upload>

            <Form.Item
              name="image_url"
              rules={[{ required: true, message: "Загрузите изображение" }]}
              style={{ display: "none" }}
            >
              <Input />
            </Form.Item>
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
}