import { ref, computed } from "vue"
export const usePagination = (dataSource) => {
    const currentPage = ref(1)
    const pageSize = ref(5)
    const pageData = computed(() => {
        const start = (currentPage.value - 1) * pageSize.value;
        const end = start + pageSize.value;
        return dataSource.value.slice(start, end)
    })
    return { currentPage, pageSize, pageData }
}