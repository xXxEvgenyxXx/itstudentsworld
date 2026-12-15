import { Card, Typography, Tag, Button, Image } from "antd";
import {
  ShoppingCartOutlined,
  WalletOutlined,
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";
import { clsx } from "clsx";
import { useAuth } from "@/entities/user";
import type { CosmeticItem } from "@/entities/cosmetic";
import { DATA_CY } from "@/shared/config";
import s from "./CosmeticCard.module.scss";

const { Text } = Typography;
const { Meta } = Card;

interface CosmeticCardProps {
  item: CosmeticItem;
  isWishlisted: boolean;
  isOwned: boolean;
  onBuyClick: (item: CosmeticItem) => void;
  onWishlistToggle: (item: CosmeticItem) => void;
}

export function CosmeticCard({
  item,
  isWishlisted,
  isOwned,
  onBuyClick,
  onWishlistToggle,
}: CosmeticCardProps) {
  const { isAuthenticated } = useAuth();

  return (
    <Card
      hoverable
      className={s.card}
      cover={
        <div className={s.cover}>
          <Image
            src={item.image_url}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className={s.image}
            data-cy={`cosmetic-image-${item.id}`}
          />
        </div>
      }
    >
      <Meta
        title={
          <Text ellipsis={{ tooltip: item.name }} className={s.title}>
            {item.name}
          </Text>
        }
        description={
          <div className={s.description}>
            <div className={s.topRow}>
              <Tag color="blue" className={s.typeTag}>
                {item.type.name}
              </Tag>

              <div className={s.actions}>
                {isAuthenticated && !isOwned && (
                  <Button
                    data-cy={DATA_CY.shop.BUY_BTN(item.id)}
                    type="primary"
                    shape="circle"
                    icon={<ShoppingCartOutlined />}
                    onClick={() => onBuyClick(item)}
                  />
                )}

                {isAuthenticated && (
                  <Button
                    data-cy={
                      isWishlisted
                        ? `${DATA_CY.shop.WISHLIST_BTN_PREFIX}-active-${item.id}`
                        : `${DATA_CY.shop.WISHLIST_BTN_PREFIX}-${item.id}`
                    }
                    type="primary"
                    shape="circle"
                    onClick={() => onWishlistToggle(item)}
                    icon={isWishlisted ? <HeartFilled /> : <HeartOutlined />}
                  />
                )}
              </div>
            </div>

            <Text
              strong
              className={clsx(s.price, { [s.owned]: isOwned })}
            >
              {isOwned ? (
                "Куплено"
              ) : (
                <>
                  <WalletOutlined /> {Number(item.price).toFixed(2)}
                </>
              )}
            </Text>
          </div>
        }
      />
    </Card>
  );
}