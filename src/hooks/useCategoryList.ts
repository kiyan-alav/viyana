import {useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {getCategoryListFromServer} from "@/redux/slice/AdminSlice";

export type UseCategoryListProps = {
    fetchDelay?: number;
};

export function useCategoryList({fetchDelay = 0}: UseCategoryListProps = {}) {
    const dispatch = useAppDispatch()
    const {categoryList} = useAppSelector(state => state.admin)

    const [isLoading, setIsLoading] = useState(false);
    const [offset, setOffset] = useState(0);
    const limit = 5;

    const loadCategory = async (currentOffset: number) => {
        const controller = new AbortController();
        const {signal} = controller;

        try {
            setIsLoading(true);

            if (offset > 0) {
                await new Promise((resolve) => setTimeout(resolve, fetchDelay));
            }

            dispatch(getCategoryListFromServer())
        } catch (error) {
            // @ts-ignore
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
        loadCategory(offset);
    }, []);

    const onLoadMore = () => {
        const newOffset = offset + limit;

        setOffset(newOffset);
        loadCategory(newOffset);
    };

    return {
        categoryList,
        isLoading,
        onLoadMore,
    };
}