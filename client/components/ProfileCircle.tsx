interface ProfileCircleProps {
  onMenuOpen: () => void;
}

export default function ProfileCircle({ onMenuOpen }: ProfileCircleProps) {
  return (
    <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 w-[70px] h-[70px]">
      <button 
        onClick={onMenuOpen}
        className="relative w-full h-full block"
      >
        <div className="w-full h-full rounded-full profile-glow opacity-80 hover:opacity-100 transition-opacity cursor-pointer">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/9ed40c81120269ff21ea0a0a51a632fb864d94f9?width=140"
            alt="Profile"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </button>
    </div>
  );
}
