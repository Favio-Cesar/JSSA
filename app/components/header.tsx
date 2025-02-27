export default function Header() {
  return (
    <header
      className={`bg-white text-gray-800 shadow-md p-4 flex items-center justify-between fixed w-full top-0 left-0 z-10 dark:bg-gray-800 dark:text-white`}
    >
      <div className="text-2xl font-bold text-gray-800 dark:text-white">
        JavaScript Script Analyzer
      </div>
    </header>
  );
}
