import { GroceryAction, GroceryItemType } from "@/types/grocery";

export function GroceryReducer (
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
        case "toggleComplete":
        case "toggleEditing":
        case "updateName":
        case "reset":
        case "clearCompleted":
            
    }
}