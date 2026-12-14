import { useState } from "react";
import { Row, Col, Typography, Spin, Empty, Button } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import {
  useCosmetics,
  type CosmeticItem,
  type CosmeticsQueryParams,
} from "@/entities/cosmetic";
import { useAuth } from "@/entities/user";
import { CosmeticCard } from "@/widgets/CosmeticCard";
import { PurchaseModal } from "@/features/purchase-cosmetic/ui/PurchaseModal";
import { useWishlist } from "@/features/purchase-cosmetic/api/useWishlist";
import { ShopFilters, type FilterValues } from "@/features/shop-filters";
import s from "./ShopPage.module.scss";

const { Title } = Typography;

function ShopPage() {
  const { user } = useAuth();
  const { mutate: toggleWishlist } = useWishlist();
  const [selectedItem, setSelectedItem] = useState<CosmeticItem | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [filters, setFilters] = useState<FilterValues>({
    categories: [],
    priceOperator: undefined,
    priceAmount: undefined,
  });

  const queryParams: CosmeticsQueryParams = {};

  if (filters.categories.length > 0) {
    // Бэкенд обычно ждет строку через запятую, если это multiple select
    queryParams.type = filters.categories.join(",");
  }

  if (filters.priceOperator && filters.priceAmount) {
    if (filters.priceOperator === "more") {
      queryParams.min_price = filters.priceAmount;
    } else {
      queryParams.max_price = filters.priceAmount;
    }
  }

  const { data, isLoading, isError } = useCosmetics(queryParams);

  const wishlistIds = user?.wishlist?.map((item) => item.id) || [];
  const ownedIds = user?.cosmetics?.map((item) => item.id) || [];

  const handleApplyFilters = (newFilters: FilterValues) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      categories: [],
      priceOperator: undefined,
      priceAmount: undefined,
    });
  };

  if (isLoading) {
    return (
      <div className={s.loadingWrapper}>
        <Spin size="large" />
      </div>
    );
  }

  if (isError || !data) {
    return <Empty description="Не удалось загрузить магазин" />;
  }

  return (
    <div className={s.shopPage}>
      <div className={s.headerWrapper}>
        <Title level={2} className={s.pageTitle}>
          Магазин косметики
        </Title>
        <Button
          icon={<FilterOutlined />}
          onClick={() => setIsFilterOpen(true)}
          className={s.filterToggleBtn}
        >
          Фильтры
        </Button>
      </div>

      {data.data.length === 0 ? (
        <Empty description="По вашему запросу ничего не найдено" />
      ) : (
        <Row gutter={[24, 24]}>
          {data.data.map((item) => (
            <Col xs={24} sm={12} md={8} lg={6} key={item.id}>
              <CosmeticCard
                item={item}
                isWishlisted={wishlistIds.includes(item.id)}
                isOwned={ownedIds.includes(item.id)}
                onBuyClick={setSelectedItem}
                onWishlistToggle={() => toggleWishlist(item.id)}
              />
            </Col>
          ))}
        </Row>
      )}

      <PurchaseModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <ShopFilters
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />
    </div>
  );
}

export default ShopPage;