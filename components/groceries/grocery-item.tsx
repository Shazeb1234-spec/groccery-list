import { GroceryAction, GroceryItemType } from "@/types/grocery";
import { memo } from "react";
import { Item, ItemActions, ItemContent } from "../ui/item";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { EditIcon, Trash2Icon } from "lucide-react";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";

interface Props {
    item: GroceryItemType
    dispatch: React.Dispatch<GroceryAction>
}

export const GroceryRow = memo(function GroceryRow({ item, dispatch }: Props) {
    return (

        <Item variant={"outline"}>
            <ItemContent>
               {
                item.isEditing
                ? <Input value={item.name} onChange={(e)=> {
                    dispatch( {type: "updateName", id: item.id, name: e.target.value})
                }}/>
                :  <Label>{item.name}</Label>
               }
               
            </ItemContent>
            <ItemActions>

                <Button variant={"outline"} onClick={() => {
                    dispatch({ type: "toggleEdit", id: item.id})
                }}><EditIcon />Edit</Button>

                <Button variant={"destructive"} onClick={() => {
                    dispatch({ type: "delete", id: item.id})
                }}><Trash2Icon />Delete</Button>

                <Checkbox className="shadow-2xl border-4 " checked={item.isCompleted} onCheckedChange={()=> {
                    dispatch({ type: "toggleComplete", id: item.id})
                }}/>

            </ItemActions>
        </Item>
    )
})