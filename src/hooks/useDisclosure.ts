import { useCallback, useState } from "react";

interface UseDisclosureReturn {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

const useDisclosure = (initial = false): UseDisclosureReturn => {
  const [isOpen, setIsOpen] = useState(initial);
  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onToggle = useCallback(() => setIsOpen((v) => !v), []);
  return { isOpen, onOpen, onClose, onToggle };
};

export default useDisclosure;
