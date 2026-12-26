import { X } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import type { Project } from "../../types";



type CreateProjectModalProps = {
  onClose: () => void;
  onCreated: (project: Project) => void;
};

const CreateProjectModal = ({
  onClose,
  onCreated
}: CreateProjectModalProps) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const {workspaceId} = useParams<{workspaceId: string}>();

  const handleSubmit = async(e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const response = await fetch(`http://localhost:8000/workspace/${workspaceId}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("access_token")}`
      },
      body: JSON.stringify({
        name,
        description,
      }),
    });
    const data = await response.json();
    console.log(data);

    if (response.ok) {
      // Handle successful project creation
    }
    onCreated(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-[#19382D]">
            Create project
          </h2>

          <button
            onClick={onClose}
            className="cursor-pointer text-gray-500 hover:text-gray-800"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-[#637269]">
          Create a new project to organize your tasks
          and collaborate with your team.
        </p>

        <form
          className="mt-6 space-y-5"
          onSubmit={handleSubmit}
        >
          <div>
            <label className="mb-2 block text-sm font-medium text-[#19382D]">
              Project name *
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Frontend Development"
              required
              autoFocus
              className="w-full rounded-lg border border-[#DCE4DD] px-4 py-3 text-sm outline-none focus:border-[#235440]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#19382D]">
              Description (optional)
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this project about?"
              rows={4}
              className="w-full resize-none rounded-lg border border-[#DCE4DD] px-4 py-3 text-sm outline-none focus:border-[#235440]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#DCE4DD] px-4 py-2.5 text-sm font-medium text-[#637269] hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={!name.trim()}
              className="cursor-pointer rounded-lg bg-[#235440] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#193E30] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Create project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProjectModal;