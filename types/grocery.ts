
export interface GroceryItemType {
    id: number;
    name: string;
    isCompleted: boolean;
    isEditing: boolean;

}

export type GroceryAction =
    | { type: "add", name: string}
    | { type: "delete", id: number}
    | { type: "toggleComplete", id: number}
    | { type: "toggleEdit", id: number}
    | { type: "updateName", id: number, name: string }
    | { type: "reset"}
    | { type: "clearCompleted"}