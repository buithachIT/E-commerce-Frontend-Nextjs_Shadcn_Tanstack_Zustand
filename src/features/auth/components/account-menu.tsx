"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ClipboardList, LogOut, Package, ReceiptText, Ticket, UserCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/constants/routes";
import { logout } from "@/features/auth/api/logout";
import type { Profile } from "@/features/auth/types";

type AccountMenuProps = {
  profile: Profile | null;
};

export function AccountMenu({ profile }: AccountMenuProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const logoutMutation = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      queryClient.clear();
      router.replace(ROUTES.HOME);
    },
  });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size={profile ? "lg" : "icon-lg"}
            aria-label={profile ? `Account: ${profile.userName}` : "Account"}
            disabled={logoutMutation.isPending}
          />
        }
      >
        {profile ? (
          <>
            <Avatar size="sm">
              {profile.avatarUrl && <AvatarImage src={profile.avatarUrl} alt="" />}
              <AvatarFallback>{getInitial(profile.userName)}</AvatarFallback>
            </Avatar>
            <span className="max-w-20 truncate md:max-w-40">
              {profile.userName}
            </span>
          </>
        ) : (
          <UserCheck className="size-6" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem render={<Link href={ROUTES.ORDERS} />}>
          <ReceiptText />
          My orders
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={ROUTES.MY_PRODUCTS} />}>
          <Package />
          My products
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={ROUTES.SHOP_ORDERS} />}>
          <ClipboardList />
          Shop orders
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href={ROUTES.MY_VOUCHERS} />}>
          <Ticket />
          My vouchers
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => logoutMutation.mutate()}>
          <LogOut />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function getInitial(userName: string) {
  const [initial = ""] = userName;
  return initial.toUpperCase();
}
