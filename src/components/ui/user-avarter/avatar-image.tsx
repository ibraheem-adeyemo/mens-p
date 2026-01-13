"use client";
import Image from "next/image";

interface AvatarImageProps {
  src: string;
  size?: number;
  alt?: string;
}

export default function AvatarImage({
  src,
  size = 40,
  alt = "User Avatar",
}: AvatarImageProps) {
  console.log(src, "AvatarImageProps ====");
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full object-cover"
    />
  );
}
