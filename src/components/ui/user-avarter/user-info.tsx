interface UserInfoProps {
  name: string;
  role: string;
}

export default function UserInfo({ name, role }: UserInfoProps) {
  return (
    <div className="flex flex-col leading-tight">
      <span className="font-medium text-gray-800">Hi, {name}</span>
      <span className="text-sm text-gray-500">{role}</span>
    </div>
  );
}
