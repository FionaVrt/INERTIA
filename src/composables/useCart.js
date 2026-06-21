import { ref, computed } from 'vue'

const items = ref([])

export function useCart() {

    function addItem(productName) {
        const existing = items.value.find(item => item.name === productName)

        if (existing) {
            existing.quantity++
        } else {
            items.value.push({ name: productName, quantity: 1 })
        }
    }

    function removeItem(productName) {
        const index = items.value.findIndex(item => item.name === productName)
        if (index !== -1) {
            items.value.splice(index, 1)
        }
    }

    const totalCount = computed(() => {
        return items.value.reduce((total, item) => total + item.quantity, 0)
    })

    return {
        items,
        addItem,
        removeItem,
        totalCount
    }
}