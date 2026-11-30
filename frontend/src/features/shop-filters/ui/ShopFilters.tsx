import { useState } from "react";
import {
  Collapse,
  Checkbox,
  Select,
  InputNumber,
  Button,
  Space,
  Typography,
  Spin,
} from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { useCosmeticTypes } from "@/entities/cosmetic";
import type { CosmeticType } from "@/entities/cosmetic";
import s from "./ShopFilters.module.scss";

const { Text } = Typography;
const { Panel } = Collapse;

export interface FilterValues {
  categories: CosmeticType["alias"][];
  priceOperator: "more" | "less" | undefined;
  priceAmount: number | undefined;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: FilterValues) => void;
  onReset: () => void;
}

export function ShopFilters({ isOpen, onClose, onApply, onReset }: Props) {
  const { data: types, isLoading: isTypesLoading } = useCosmeticTypes();

  const [selectedCategories, setSelectedCategories] = useState<
    CosmeticType["alias"][]
  >([]);
  const [priceOperator, setPriceOperator] = useState<
    "more" | "less" | undefined
  >(undefined);
  const [priceAmount, setPriceAmount] = useState<number | undefined>(undefined);

  const handleReset = () => {
    setSelectedCategories([]);
    setPriceOperator(undefined);
    setPriceAmount(undefined);
    onReset();
  };

  const handleApply = () => {
    onApply({
      categories: selectedCategories,
      priceOperator,
      priceAmount,
    });
    onClose();
  };

  // Checkbox.Group возвращает базовые типы, поэтому приводим их к нашему union
  const handleCategoryChange = (
    checkedValues: (string | number | boolean)[],
  ) => {
    setSelectedCategories(checkedValues as CosmeticType["alias"][]);
  };

  return (
    <>
      {isOpen && <div className={s.overlay} onClick={onClose} />}

      <div className={`${s.filterPanel} ${isOpen ? s.open : ""}`}>
        <div className={s.header}>
          <Text className={s.title}>Фильтры</Text>
          <Button
            type="text"
            icon={<CloseOutlined />}
            onClick={onClose}
            className={s.closeBtn}
          />
        </div>

        <div className={s.content}>
          <Collapse defaultActiveKey={["1", "2"]} ghost>
            <Panel header="Фильтры по категориям" key="1">
              {isTypesLoading ? (
                <Spin size="small" />
              ) : (
                <Checkbox.Group
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                  onChange={handleCategoryChange}
                  value={selectedCategories}
                >
                  {types?.map((type) => (
                    <Checkbox
                      key={type.alias}
                      value={type.alias}
                      className={s.checkbox}
                    >
                      {type.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              )}
            </Panel>

            <Panel header="Фильтр по цене" key="2">
              <Space.Compact style={{ width: "100%" }}>
                <Select
                  placeholder="Условие"
                  allowClear
                  value={priceOperator}
                  onChange={setPriceOperator}
                  style={{ width: "50%" }}
                  options={[
                    { value: "more", label: "Больше" },
                    { value: "less", label: "Меньше" },
                  ]}
                />
                <InputNumber
                  placeholder="Сумма"
                  value={priceAmount}
                  onChange={(val) => setPriceAmount(val || undefined)}
                  className={s.sum}
                  style={{ width: "50%" }}
                  min={0}
                />
              </Space.Compact>
            </Panel>
          </Collapse>
        </div>

        <div className={s.footer}>
          <Button
            type="default"
            onClick={handleReset}
            className={s.btnReset}
            block
          >
            Сбросить фильтры
          </Button>
          <Button
            type="primary"
            onClick={handleApply}
            className={s.btnApply}
            block
          >
            Применить
          </Button>
        </div>
      </div>
    </>
  );
}
