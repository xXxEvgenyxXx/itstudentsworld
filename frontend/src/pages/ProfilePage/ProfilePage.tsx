import { useState } from "react";
import { useAuth } from "@/entities/user";
import { ProfileInfo } from "@/widgets/ProfileInfo";
import { WalletCard } from "@/widgets/WalletCard";
import { ProfileTabs } from "@/widgets/ProfileTabs";
import { DepositModal } from "@/features/deposit-funds";
import { allRoutes } from "@/app/router/routes";
import s from "./ProfilePage.module.scss";

export function ProfilePage() {
  const { user } = useAuth();
  const [isDepositOpen, setIsDepositOpen] = useState(false);

  if (!user) return null;

  return (
    <div className={s.profilePage}>
      <h1 className={s.title}>Личный кабинет</h1>

      <div className={s.grid}>
        <div className={s.colInfo}>
          <ProfileInfo user={user} />
        </div>
        <div className={s.colWallet}>
          <WalletCard
            wallet={user.wallet}
            shopRoute={allRoutes.publicRoutes.SHOP_PAGE.path}
            onDepositClick={() => setIsDepositOpen(true)}
          />
        </div>
      </div>

      <ProfileTabs
        user={user}
        shopRoute={allRoutes.publicRoutes.SHOP_PAGE.path}
      />

      <DepositModal
        isOpen={isDepositOpen}
        onClose={() => setIsDepositOpen(false)}
      />
    </div>
  );
}
