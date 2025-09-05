import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

export default function RecipeModal({ isOpen, onClose, recipe }) {
  if (!recipe) return null;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        {/* Modal Panel */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                <Dialog.Title className="text-2xl font-bold mb-2">
                  {recipe.name}
                </Dialog.Title>
                <p className="text-gray-600 mb-4">{recipe.description}</p>

                <div className="flex gap-3 text-sm text-gray-500 mb-4">
                  <span className="px-2 py-1 bg-gray-100 rounded-full">{recipe.time}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full">{recipe.difficulty}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded-full">{recipe.ingredients.length} ingredients</span>
                </div>

                <h4 className="font-semibold mb-2">Ingredients:</h4>
                <ul className="list-disc list-inside text-gray-700 mb-4">
                  {recipe.ingredients.map((ing) => (
                    <li key={ing}>{ing}</li>
                  ))}
                </ul>

                <h4 className="font-semibold mb-2">Instructions:</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {recipe.instructions || "Step-by-step instructions will go here. (We can expand later!)"}
                </p>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:scale-105 transition-transform"
                  >
                    Close
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
