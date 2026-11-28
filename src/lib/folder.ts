import { ROOT_FOLDER } from "@/lib/types";

export interface FolderEntry {
  path: string;
  name: string;
  createdAt: string;
  explicit: boolean;
}

export async function fetchFolders(path: string = ROOT_FOLDER): Promise<{ success: boolean; folders?: FolderEntry[]; error?: string }> {
  try {
    const response = await fetch(`/api/v1/folders?path=${encodeURIComponent(path)}`);
    return await response.json();
  } catch {
    return { success: false, error: "Failed to fetch folders" };
  }
}

export async function createFolder(parent: string, name: string): Promise<{ success: boolean; folder?: FolderEntry; error?: string }> {
  try {
    const response = await fetch("/api/v1/folders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parent, name }),
    });
    return await response.json();
  } catch {
    return { success: false, error: "Failed to create folder" };
  }
}

export async function renameFolder(path: string, newName: string): Promise<{ success: boolean; newPath?: string; error?: string }> {
  try {
    const response = await fetch("/api/v1/folders", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, newName }),
    });
    return await response.json();
  } catch {
    return { success: false, error: "Failed to rename folder" };
  }
}

export async function deleteFolder(path: string): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`/api/v1/folders?path=${encodeURIComponent(path)}`, { method: "DELETE" });
    return await response.json();
  } catch {
    return { success: false, error: "Failed to delete folder" };
  }
}
