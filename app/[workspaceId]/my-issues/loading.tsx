import SubtendLoader from "@/components/Loader/SubtendLoader";

export default function Loading() {
  return (
    <div className="flex min-h-[84vh] w-full items-center justify-center">
      <SubtendLoader />
    </div>
  );
}
