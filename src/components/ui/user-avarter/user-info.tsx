interface UserInfoProps {
  name: string;
  role: string;
}

export default function UserInfo({ name, role }: UserInfoProps) {
  return (
    <div className="flex flex-col leading-tight">
      <span className="font-medium text-text-primary">Hi, {name}</span>
      <span className="text-sm text-text-secondary">{role}</span>
    </div>
  );
}
