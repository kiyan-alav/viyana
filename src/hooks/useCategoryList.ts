import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getCategoryListFromServer } from "@/redux/slice/AdminSlice";

export function useCategoryList() {
  const dispatch = useAppDispatch();
  const { categoryList } = useAppSelector((state) => state.admin);

  const [isLoading, setIsLoading] = useState(false);

  const loadCategory = async () => {
    try {
      setIsLoading(true);

      dispatch(getCategoryListFromServer());
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      if (error.name === "AbortError") {
        // eslint-disable-next-line no-console
        console.log("Fetch aborted");
      } else {
        // eslint-disable-next-line no-console
        console.error("There was an error with the fetch operation:", error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCategory();
  }, []);

  return {
    categoryList,
    isLoading,
  };
}
