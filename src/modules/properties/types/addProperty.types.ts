export interface PhotoDropzoneProps {
  remainingSlots: number;
  onImagesReady: (files: File[]) => void;
}
export type UseImageSelectionOptions = PhotoDropzoneProps;