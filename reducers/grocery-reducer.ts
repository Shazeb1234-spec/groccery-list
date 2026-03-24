import { Item } from "@/components/ui/item";
import { GroceryAction, GroceryItemType } from "@/types/grocery";

export function groceryReducer(
    state: GroceryItemType[],
    action: GroceryAction
): GroceryItemType[] {
    switch (action.type) {
        case "add":
            return [
                ...state,
                {
                    id: Date.now(),
                    name: action.name,
                    isCompleted: false,
                    isEditing: false,
                }
            ]
        case "delete":
            return state.filter(item => item.id !== action.id)
        case "toggleComplete":
            return state.map(item => item.id === action.id
                ? { ...item, isCompleted: !item.isCompleted }
                : item
            )

        case "toggleEdit":
            return state.map(item => item.id === action.id
                ? { ...item, isEditing: !item.isEditing }
                : item
            )
        case "updateName":
            return state.map(item => item.id === action.id
                ? { ...item, name: action.name }
                : item
            )
        case "reset":
            return []
        case "clearCompleted":
            return state.filter(item => item.isCompleted === false)
        default:
            return state
    }
}