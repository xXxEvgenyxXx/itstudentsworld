import { useState } from "react";
import { Modal, Form, Input, Alert } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { DATA_CY } from "@/shared/config";
import { parseApiError } from "@/shared/api";
import { useChangePassword } from "../api/useChangePassword";
import {
  changePasswordSchema,
} from "../model/schemas";
import s from "./ChangePasswordModal.module.scss";

interface Props {
  userId: number;
  isOpen: boolean;
  onClose: () => void;
}

export function ChangePasswordModal({ userId, isOpen, onClose }: Props) {
  const [form] = Form.useForm();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { mutate: changePassword, isPending } = useChangePassword();

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        setErrorMsg(null);
        const result = changePasswordSchema.safeParse(values);
        if (!result.success) return;

        changePassword(
          { userId, data: result.data },
          {
            onSuccess: () => {
              form.resetFields();
              onClose();
            },
            onError: (error) => {
              setErrorMsg(parseApiError(error).message);
            },
          },
        );
      })
      .catch(() => {});
  };

  const handleCancel = () => {
    form.resetFields();
    setErrorMsg(null);
    onClose();
  };

  return (
    <Modal
      title="Смена пароля"
      open={isOpen}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Сменить пароль"
      cancelText="Отмена"
      confirmLoading={isPending}
      destroyOnClose
      className={s.modal}
      data-cy={DATA_CY.profile.PASSWORD_MODAL}
      okButtonProps={{ "data-cy": DATA_CY.profile.PASSWORD_SUBMIT }}
    >
      {errorMsg && (
        <Alert
          type="error"
          showIcon
          message={errorMsg}
          className={s.error}
          data-cy={DATA_CY.profile.PASSWORD_ERROR}
        />
      )}

      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          name="current_password"
          label="Текущий пароль"
          rules={[{ required: true, message: "Введите текущий пароль" }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            size="large"
            data-cy={DATA_CY.profile.PASSWORD_CURRENT}
          />
        </Form.Item>

        <Form.Item
          name="password"
          label="Новый пароль"
          rules={[
            { required: true, message: "Введите новый пароль" },
            { min: 8, message: "Пароль должен быть не менее 8 символов" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            size="large"
            data-cy={DATA_CY.profile.PASSWORD_NEW}
          />
        </Form.Item>

        <Form.Item
          name="password_confirmation"
          label="Повторите новый пароль"
          dependencies={["password"]}
          rules={[
            { required: true, message: "Повторите новый пароль" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Пароли не совпадают"));
              },
            }),
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            size="large"
            data-cy={DATA_CY.profile.PASSWORD_CONFIRM}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}