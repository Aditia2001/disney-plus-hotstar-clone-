import { useEffect, useState } from "react";
// konsepnya adalah ketika dalam waktu beberapa detik tidak ada input lagi maka itu adalah valuenya
const useDebounce = (value: string | number, delay: number = 300) => {
  const [deBounceValue, setDebounceValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounceValue(value);
    }, delay);
    //todo return Cleanup Function ini akan dijalankan otomatis kalau ada unmount (elemen di DOM hilang artinya hilang dari display) dan kalau ada perubahan depedensi array paramter useEffect
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return deBounceValue;
};

export default useDebounce;
