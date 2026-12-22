import { X } from "lucide-react";
import { useState } from "react";
import type { Workspace } from "../../types";


type CreateWorkspaceModalProps = {
  onClose: () => void;
  onCreated: (workspace: Workspace) => void;
};

const CreateWorkspaceModal = ({
  onClose,
  onCreated
}: CreateWorkspaceModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const token = localStorage.getItem("access_token");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    try{
      const response = await fetch("http://localhost:8000/workspace/create",{
        method: "POST",
        headers:{
          "Content-Type": "application/json",
           "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          name,
          description
        })
      })

      if (!response.ok) {
        throw new Error("Failed to create workspace");
      }

      const data = await response.json();
      onCreated(data);
      onClose();
    } catch (error) {
      console.error("Error creating workspace:", error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 text-left shadow-xl"
      >

       
        <div className="flex items-center justify-between">
          <h2
            id="modal-title"
            className="text-xl font-semibold text-[#19382d]"
          >
            Create workspace
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-lg p-1 text-[#637269] hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#637269]">
          Create a space for your projects and team.
        </p>

        <form onSubmit={handleSubmit} className="mt-6">

         
          <div>
            <label
              htmlFor="workspace-name"
              className="text-sm font-medium text-[#19382d]"
            >
              Workspace name *
            </label>

            <input
              id="workspace-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Personal Workspace"
              required
              autoFocus
              className="mt-2 w-full rounded-lg border border-[#d3ded4] px-4 py-3 text-sm outline-none focus:border-[#235440] focus:ring-2 focus:ring-[#235440]/10"
            />
          </div>

          
          <div className="mt-5">
            <label
              htmlFor="workspace-description"
              className="text-sm font-medium text-[#19382d]"
            >
              Description (optional)
            </label>

            <textarea
              id="workspace-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this workspace about?"
              rows={4}
              className="mt-2 w-full resize-none rounded-lg border border-[#d3ded4] px-4 py-3 text-sm outline-none focus:border-[#235440] focus:ring-2 focus:ring-[#235440]/10"
            />
          </div>

          
          <div className="mt-6 flex justify-end gap-3 border-t border-[#e1e8e1] pt-5">

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#d3ded4] px-4 py-2.5 text-sm font-medium text-[#637269] hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!name.trim()}
              className="cursor-pointer rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#193e30] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create workspace
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateWorkspaceModal;