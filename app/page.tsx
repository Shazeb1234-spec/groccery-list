'use client'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item, ItemActions, ItemContent } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { CheckCheckIcon, DeleteIcon, EditIcon, PlusIcon, RefreshCwIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

interface GrocceryItemType {
    id: number,
    name: string
}

export default function Page() {

    const [newItem, setNewItem] = useState("")


    const [groceries, setGroceries] = useState<GrocceryItemType[]>([
        { id: 1, name: "Rice" },
        { id: 2, name: "Milk" },
        { id: 3, name: "Bread" },
    ]) 

    const GrocceryItem = (({item}:{item:GrocceryItemType}) => {
        return (
            <Item variant={"outline"}>
                <ItemContent>
                    <Label>{item.name}</Label>
                </ItemContent>
                <ItemActions>
                    <Button variant={"outline"}><EditIcon />Edit</Button>
                    <Button variant={"destructive"}><Trash2Icon />Delete</Button>
                </ItemActions>
            </Item>
        )
    });

    return (
        <div className="flex flex-col gap-4 justify-center items-center h-screen">
            <Card className="max-w-xl w-full">
                <CardHeader>
                    <CardTitle>Groccery List</CardTitle>
                    <Label className="text-2xl">A list of your items-</Label>
                </CardHeader>
                <CardContent>
                    <Item>
                        <ItemContent>
                            <Input value={newItem} onChange={(e)=> {setNewItem(e.target.value)}} placeholder="Enter your item..."></Input>
                        </ItemContent>
                        <ItemActions>
                            <Button onClick={() => {
                                if (newItem.trim() !== "") {
                                    setGroceries([
                                        ...groceries,{id:groceries.length+1,name:newItem}
                                    ])
                                }
                            }}><PlusIcon />   Add</Button>
                        </ItemActions>
                    </Item>
                    <div>
                        { groceries.map( (item) =>
                        <GrocceryItem item={item} key={item.id} />
                        )}
                    </div>
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-4">
                    <Button variant={"destructive"} className="w-full"><RefreshCwIcon />Reset</Button>
                    <Button className="w-full"><CheckCheckIcon />Clear Completed</Button>
                </CardFooter>
            </Card>
        </div>
    )
}