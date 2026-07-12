import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ProfileClient } from "@/components/profile/ProfileClient";

export const metadata: Metadata = {
  title: "My Profile — Wanderly",
};

export default function ProfilePage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="max-w-2xl">
        <ProfileClient />
      </Container>
    </div>
  );
}
