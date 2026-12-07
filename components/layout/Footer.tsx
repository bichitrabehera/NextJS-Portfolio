import SnowAccumulation from "../ui/SnowAccumulation";

export default function Footer() {
  return (
    <footer className="relative mx-auto mt-20">
      <SnowAccumulation maxHeight={45} growthSpeed={1} />
    </footer>
  );
}
