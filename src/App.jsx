import { useState,useRef } from "react";
import { removeBackground } from "@imgly/background-removal";


export default function BackgroundRemover() {

  const [originalImage,setOriginalImage] = useState(null);
  const [processedImage,setProcessedImage] = useState(null);
  const [isProcessing,setIsProcessing] = useState(false);
  const [error,setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = async (file) => {
    
    if(!file || !file.type.startsWith("image/")){
      setError("Please select a valid image file.");
      return;
    }

    setError(null);
    setProcessedImage(null);

    const reader = new FileReader();
    reader.onload = async (e) => {
      
      if( e.target && typeof e.target.result === "string" ){
        setOriginalImage(e.target.result);
      }

    }

    reader.readAsDataURL(file);
    
    setIsProcessing(true);

    try {
      
      const blob = await removeBackground(file);
      const url = URL.createObjectURL(blob);
      setProcessedImage(url);


    } catch (error) {
      setError("Failed to remove background.");
      console.log(error);
    }
    finally {
      setIsProcessing(false);
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault();
  }

  const handleDrop = (e) => {
    e.preventDefault();

    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  }

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleFileChange(file);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-950 via-neutral-900 to-purple-950 flex flex-col items-center justify-center p-4 gap-12">
      <h1 className="text-7xl text-center bg-gradient-to-r text-purple-200 ">
        Background Remover
      </h1>
    </div>
  );
}
