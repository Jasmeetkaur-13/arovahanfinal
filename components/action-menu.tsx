"use client"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Eye, Edit, UserPlus, ToggleLeft, X, Trash2, RotateCcw, Trash } from "lucide-react";

interface ActionMenuProps {
  onView?: () => void;
  onEdit?: () => void;
  onAssignRider?: () => void;
  onToggleStatus?: () => void;
  onCancel?: () => void;
  onDelete?: () => void;
  onRestore?: () => void;
  onPermanentlyDelete?: () => void;
  isDeleted?: boolean;
  showView?: boolean;
  showEdit?: boolean;
  showAssignRider?: boolean;
  showToggleStatus?: boolean;
  showCancel?: boolean;
  showDelete?: boolean;
  showRestore?: boolean;
  showPermanentlyDelete?: boolean;
}

export function ActionMenu({
  onView,
  onEdit,
  onAssignRider,
  onToggleStatus,
  onCancel,
  onDelete,
  onRestore,
  onPermanentlyDelete,
  isDeleted = false,
  showView = true,
  showEdit = true,
  showAssignRider = false,
  showToggleStatus = false,
  showCancel = false,
  showDelete = true,
  showRestore = false,
  showPermanentlyDelete = false,
}: ActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {showView && onView && (
          <DropdownMenuItem onClick={onView}>
            <Eye className="mr-2 h-4 w-4" />
            View Details
          </DropdownMenuItem>
        )}
        {showEdit && onEdit && !isDeleted && (
          <DropdownMenuItem onClick={onEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </DropdownMenuItem>
        )}
        {showAssignRider && onAssignRider && !isDeleted && (
          <DropdownMenuItem onClick={onAssignRider}>
            <UserPlus className="mr-2 h-4 w-4" />
            Assign Rider
          </DropdownMenuItem>
        )}
        {showToggleStatus && onToggleStatus && !isDeleted && (
          <DropdownMenuItem onClick={onToggleStatus}>
            <ToggleLeft className="mr-2 h-4 w-4" />
            Toggle Active/Inactive
          </DropdownMenuItem>
        )}
        {showCancel && onCancel && !isDeleted && (
          <DropdownMenuItem onClick={onCancel}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </DropdownMenuItem>
        )}
        {(showView || showEdit || showAssignRider || showToggleStatus || showCancel) && 
         (showDelete || showRestore || showPermanentlyDelete) && (
          <DropdownMenuSeparator />
        )}
        {showRestore && onRestore && isDeleted && (
          <DropdownMenuItem onClick={onRestore}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Restore
          </DropdownMenuItem>
        )}
        {showDelete && onDelete && !isDeleted && (
          <DropdownMenuItem onClick={onDelete} className="text-destructive">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </DropdownMenuItem>
        )}
        {showPermanentlyDelete && onPermanentlyDelete && (
          <DropdownMenuItem onClick={onPermanentlyDelete} className="text-destructive">
            <Trash className="mr-2 h-4 w-4" />
            Permanently Delete
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

