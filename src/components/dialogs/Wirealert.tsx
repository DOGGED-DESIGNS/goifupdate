import React from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "../ui/button";
import { Copy } from "lucide-react";
export default function Wirealert() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size={"lg"} className="mt-4">
          {" "}
          BANK DETAILS{" "}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            Wire Transfer 04129/1013390 Banks Address:111 Betts Avenue,
            Saskatoon, Saskatchewan,S7M 1L2. RBC Swift code: ROYCCAT2
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>
            {" "}
            Copy <Copy />{" "}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
