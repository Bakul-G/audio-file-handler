     import React from 'react';
     import { useDropzone } from 'react-dropzone';

     const AudioUploader = () => {
       const onDrop = (acceptedFiles) => {
         acceptedFiles.forEach((file) => {
           if (file.type === 'audio/wav') {
             // Handle the .wav file
             console.log('Accepted audio file:', file);
           } else {
             console.error('File type not supported');
           }
         });
       };

       const { getRootProps, getInputProps } = useDropzone({ onDrop });

       return (
         <div {...getRootProps()} style={{ border: '2px dashed #ccc', padding: '20px' }}>
           <input {...getInputProps()} />
           <p>Drag 'n' drop some files here, or click to select files</p>
         </div>
       );
     };

     export default AudioUploader;
     