import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="header text-xl font-semibold">
      Current Balance = broke ahh
      <div className="header-wrapper">
        Exit
        <form>
          <Button type="submit" className="sign-out-button">
            <Link href="/sign-in">
              <Image
                src="/assets/icons/logout.svg"
                alt="logo"
                width={24}
                height={24}
                className="w-6"
              ></Image>
            </Link>
          </Button>
        </form>
      </div>
    </header>
  );
};
export default Header;
