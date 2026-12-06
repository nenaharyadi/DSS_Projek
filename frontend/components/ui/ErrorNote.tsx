/**
 * Pesan error singkat untuk kegagalan pemanggilan backend / data input tidak valid.
 * Gaya mengikuti banner "Tidak Konsisten" di halaman Bobot AHP.
 */
export default function ErrorNote({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="w-full rounded-lg px-4 py-3 text-xs sm:text-[13px] font-medium bg-red-50 text-[#b91c1c]"
    >
      {message}
    </div>
  );
}
