import { usePage } from "@inertiajs/react";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { MdOutlineFileUpload } from "react-icons/md";
import { toast } from "sonner";

const ImageItem = ({ onSelect, index, image, selectedImage, multiple }) => {
    const isSelected = () => {
        if (multiple) {
            return selectedImage?.find(
                (item) => item.filename === image.filename
            );
        } else {
            return selectedImage?.filename === image.filename;
        }
    };

    return (
        <button
            onClick={() => onSelect(image)}
            key={`media-${index}`}
            className={`w-full rounded-xl overflow-hidden ${
                isSelected()
                    ? "border-2 border-blue-600"
                    : "border-2 border-transparent"
            }`}
        >
            <img
                src={image?.url}
                className="w-full h-[150px] object-cover"
                alt=""
            />
        </button>
    );
};

export default function MediaLibrary({ onConfirm, multiple = false }) {
    const { auth } = usePage().props;
    const inputFileRef = useRef();
    const [activeTab, setActiveTab] = useState(1);
    const [images, setImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(multiple ? [] : null);

    const handleClickUpload = () => {
        if (inputFileRef) inputFileRef?.current?.click();
    };

    const handleChangeUpload = async (e) => {
        const file = e.target.files[0];

        if (file.size > 1024 * 1024) {
            alert("File must be less than or equal 1MB");
            return;
        }

        const formData = new FormData();

        formData.append("file", file);
        formData.append("role", "admin");
        formData.append("user_id", auth?.user?.id);

        try {
            const response = await axios.post("/api/media", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            const newImages = [response?.data?.data, ...images];
            setImages(newImages);
            setActiveTab(2);
        } catch (error) {
            toast.error("Failed to upload media");
        }
    };

    useEffect(() => {
        const fetchData = () => {
            axios.get("/api/media").then((response) => {
                console.log(response);
                setImages(response?.data?.data);
            });
        };

        fetchData();
    }, []);

    const handleSelectMedia = (image) => {
        if (multiple) {
            const selectedImages = [...selectedImage];
            const index = selectedImages.findIndex(
                (item) => item.id === image.id
            );

            console.log(index);
            if (index === -1) {
                selectedImages.push(image);
            } else {
                selectedImages.splice(index, 1);
            }
            setSelectedImage(selectedImages);
        } else {
            setSelectedImage(image);
        }
    };

    console.log(selectedImage);

    return (
        <div>
            <a
                id="media-library-opener"
                href="#mediaLibraryModal"
                className="btn fixed left-[-100%] opacity-0"
            >
                open modal
            </a>

            {/* Put this part before </body> tag */}
            <div className="modal" role="dialog" id="mediaLibraryModal">
                <div className="modal-box w-11/12 max-w-5xl">
                    <div className="h-[500px]">
                        <div
                            role="tablist"
                            className="tabs tabs-bordered max-w-[400px]"
                        >
                            <a
                                onClick={() => setActiveTab(1)}
                                role="tab"
                                className={`tab ${
                                    activeTab === 1
                                        ? "tab-active font-bold"
                                        : ""
                                }`}
                            >
                                Upload New Media
                            </a>
                            <a
                                onClick={() => setActiveTab(2)}
                                role="tab"
                                className={`tab ${
                                    activeTab === 2
                                        ? "tab-active font-bold"
                                        : ""
                                }`}
                            >
                                Media Library
                            </a>
                        </div>
                        {activeTab === 1 ? (
                            <div className="modal-content h-full flex items-center justify-center">
                                <div>
                                    <button
                                        onClick={handleClickUpload}
                                        className="btn btn-outline"
                                    >
                                        <MdOutlineFileUpload className="w-5 h-5" />
                                        Upload Media
                                    </button>
                                    <input
                                        ref={inputFileRef}
                                        type="file"
                                        className="fixed left-[-100%] opacity-0"
                                        onChange={handleChangeUpload}
                                    />
                                </div>
                            </div>
                        ) : activeTab === 2 ? (
                            <div className="modal-content h-[450px] overflow-y-scroll">
                                <div className="grid grid-cols-4 mt-4 gap-4 ">
                                    {images?.map((image, index) => {
                                        return (
                                            <ImageItem
                                                key={index}
                                                onSelect={handleSelectMedia}
                                                index={index}
                                                image={image}
                                                selectedImage={selectedImage}
                                                multiple={multiple}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <></>
                        )}
                    </div>

                    <div className="modal-action">
                        <a href="#" className="btn">
                            Close
                        </a>
                        <a
                            href="#"
                            onClick={() => {
                                if (onConfirm) onConfirm(selectedImage);
                                setSelectedImage(multiple ? [] : null);
                            }}
                            disabled={selectedImage === null}
                            className="btn btn-primary"
                        >
                            Select Media
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
