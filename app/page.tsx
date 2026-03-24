'use client'
import { GroceryRow } from "@/components/groceries/grocery-item";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Item, ItemActions, ItemContent } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { groceryReducer } from "@/reducers/grocery-reducer";
import { CheckCheckIcon, DeleteIcon, EditIcon, PlusIcon, RefreshCwIcon, Trash2Icon } from "lucide-react";
import { motion } from "motion/react";
import { useReducer, useState } from "react";

interface GrocceryItemType {
    id: number,
    name: string
}

export default function Page() {

    const [newItem, setNewItem] = useState("")


    const [groceries, dispatch] = useReducer(groceryReducer, []);

    const addItem = () => {
        if (!newItem.trim()) return;
        dispatch({ type: "add", name: newItem })
        setNewItem("")
    }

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
                            <Input value={newItem} onChange={(e) => { setNewItem(e.target.value) }} placeholder="Enter your item..."></Input>
                        </ItemContent>
                        <ItemActions>
                            <motion.button
                                whileTap={{ scale: 1.2 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                style={{
                                    padding: "10px 20px",
                                    fontSize: "16px",
                                    cursor: "pointer"
                                }}
                            >
                                <Button onClick={() => {
                                    addItem(
                                    )
                                }}><PlusIcon />   Add</Button>
                            </motion.button>

                        </ItemActions>
                    </Item>
                    <ScrollArea className="h-[200px] rounded-md border p-4">
                        {groceries.map((item) =>
                            <GroceryRow key={item.id} item={item} dispatch={dispatch} />
                        )}
                    </ScrollArea>
                </CardContent>
                <CardFooter className="grid grid-cols-2 gap-4">
                    <motion.button
                        whileTap={{ scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        style={{
                            padding: "10px 20px",
                            fontSize: "16px",
                            cursor: "pointer"
                        }}
                    >
                        <Button variant={"destructive"} className="w-full" onClick={() => {
                            dispatch({ type: "reset" })
                        }}><RefreshCwIcon />Reset</Button>
                    </motion.button>

                    <motion.button
                    onClick={() => {
                            dispatch({ type: "clearCompleted" })
                        }}
                        whileTap={{ scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        style={{
                            padding: "10px 20px",
                            fontSize: "16px",
                            cursor: "pointer"
                        }}
                    >
                        <Button className="w-full" onClick={() => {
                            dispatch({ type: "clearCompleted" })
                        }}> <CheckCheckIcon />Clear Completed</Button>
                    </motion.button>


                </CardFooter>
            </Card>
        </div >
    )
}