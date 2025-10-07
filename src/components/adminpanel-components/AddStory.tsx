'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/carddefault";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Upload, FileText, Image, Loader2, Plus, Trash2, X, Eye } from "lucide-react";

interface Story {
    _id: string;
    id: string;
    title: string;
    description: string;
    category: string;
    readTime: string;
    coverImage: string;
    pdfPath: string;
    createdAt: string;
}

interface AddStoryFormProps {
    onStoryAdded?: () => void;
}

export default function StoryManagement({ onStoryAdded }: AddStoryFormProps) {
    const [stories, setStories] = useState<Story[]>([]);
    const [showPopup, setShowPopup] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        readTime: '',
    });
    const [coverImage, setCoverImage] = useState<File | null>(null);
    const [pdfFile, setPdfFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    // Fetch stories on component mount
    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            setIsLoading(true);
            const response = await fetch('/api/storyadd');
            const result = await response.json();

            if (response.ok) {
                setStories(result.stories || []);
            } else {
                setMessage({ type: 'error', text: 'Failed to fetch stories' });
            }
        } catch (error) {
            setMessage({type: 'error', text: `${error}`});
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteStory = async (storyId: string) => {
        if (!window.confirm('Are you sure you want to delete this story?')) return;

        try {
            const response = await fetch(`/api/storyadd?id=${storyId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                setStories(stories.filter(story => story._id !== storyId));
                setMessage({ type: 'success', text: 'Story deleted successfully!' });
            } else {
                setMessage({ type: 'error', text: 'Failed to delete story' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: `${error}` });
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'pdf') => {
        const file = e.target.files?.[0];
        if (file) {
            if (type === 'image') {
                setCoverImage(file);
            } else {
                setPdfFile(file);
            }
        }
    };

    const resetForm = () => {
        setFormData({ title: '', description: '', category: '', readTime: '' });
        setCoverImage(null);
        setPdfFile(null);
        setMessage(null);

        // Reset file inputs
        const imageInput = document.getElementById('coverImage') as HTMLInputElement;
        const pdfInput = document.getElementById('pdfFile') as HTMLInputElement;
        if (imageInput) imageInput.value = '';
        if (pdfInput) pdfInput.value = '';
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!coverImage || !pdfFile) {
            setMessage({ type: 'error', text: 'Please select both cover image and PDF file' });
            return;
        }

        setIsSubmitting(true);
        setMessage(null);

        try {
            const submitFormData = new FormData();
            submitFormData.append('title', formData.title);
            submitFormData.append('description', formData.description);
            submitFormData.append('category', formData.category);
            submitFormData.append('readTime', formData.readTime);
            submitFormData.append('coverImage', coverImage);
            submitFormData.append('pdf', pdfFile);

            const response = await fetch('/api/storyadd', {
                method: 'POST',
                body: submitFormData,
            });

            const result = await response.json();

            if (response.ok) {
                setMessage({ type: 'success', text: 'Story added successfully!' });
                resetForm();
                await fetchStories(); // Refresh stories list

                // Close popup after 2 seconds
                setTimeout(() => {
                    setShowPopup(false);
                    setMessage(null);
                }, 2000);

                onStoryAdded?.();
            } else {
                setMessage({ type: 'error', text: result.error || 'Failed to add story' });
            }
        } catch (error) {
            setMessage({ type: 'error', text: `${error}` });
        } finally {
            setIsSubmitting(false);
        }
    };

    const closePopup = () => {
        setShowPopup(false);
        resetForm();
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Story Management</h1>
                <Button
                    onClick={() => setShowPopup(true)}
                    className="flex items-center space-x-2 bg-black hover:bg-gray-800"
                >
                    <Plus className="w-4 h-4" />
                    <span>Add New Story</span>
                </Button>
            </div>

            {/* Message Display */}
            {message && (
                <div className={`mb-4 p-3 rounded-md text-sm ${
                    message.type === 'success'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                }`}>
                    {message.text}
                </div>
            )}

            {/* Stories Grid */}
            {isLoading ? (
                <div className="flex justify-center items-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
                    <span className="ml-2 text-gray-500">Loading stories...</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stories.length === 0 ? (
                        <div className="col-span-full text-center py-12">
                            <p className="text-gray-500 text-lg">No stories found. Add your first story!</p>
                        </div>
                    ) : (
                        stories.map((story) => (
                            <Card key={story._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={story.coverImage}
                                        alt={story.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
                                        {story.readTime}
                                    </div>
                                </div>

                                <CardContent className="p-4">
                                    <h3 className="font-bold text-lg mb-2 line-clamp-2">{story.title}</h3>
                                    <p className="text-gray-600 text-sm mb-3 line-clamp-3">{story.description}</p>
                                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                                        <span className="bg-gray-100 px-2 py-1 rounded">{story.category}</span>
                                        <span>{new Date(story.createdAt).toLocaleDateString()}</span>
                                    </div>

                                    <div className="flex space-x-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => window.open(story.pdfPath, '_blank')}
                                            className="flex-1 flex items-center justify-center space-x-1"
                                        >
                                            <Eye className="w-3 h-3" />
                                            <span>View PDF</span>
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => handleDeleteStory(story._id)}
                                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            )}

            {/* Popup Form */}
            {showPopup && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-2xl font-bold">Add New Story</h2>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={closePopup}
                                className="p-2"
                            >
                                <X className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="p-6">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Title */}
                                <div className="space-y-2">
                                    <Label htmlFor="title">Story Title</Label>
                                    <Input
                                        id="title"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        placeholder="Enter story title"
                                        required
                                    />
                                </div>

                                {/* Description */}
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="Enter story description"
                                        rows={4}
                                        required
                                    />
                                </div>

                                {/* Category and Read Time */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="category">Category</Label>
                                        <Input
                                            id="category"
                                            name="category"
                                            value={formData.category}
                                            onChange={handleInputChange}
                                            placeholder="e.g., Fantasy, Adventure"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="readTime">Read Time</Label>
                                        <Input
                                            id="readTime"
                                            name="readTime"
                                            value={formData.readTime}
                                            onChange={handleInputChange}
                                            placeholder="e.g., 5 min read"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Cover Image */}
                                <div className="space-y-2">
                                    <Label htmlFor="coverImage">Cover Image</Label>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            id="coverImage"
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleFileChange(e, 'image')}
                                            className="hidden"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => document.getElementById('coverImage')?.click()}
                                            className="flex items-center space-x-2"
                                        >
                                            <Image className="w-4 h-4" />
                                            <span>{coverImage ? coverImage.name : 'Select Cover Image'}</span>
                                        </Button>
                                    </div>
                                </div>

                                {/* PDF File */}
                                <div className="space-y-2">
                                    <Label htmlFor="pdfFile">PDF File</Label>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            id="pdfFile"
                                            type="file"
                                            accept=".pdf"
                                            onChange={(e) => handleFileChange(e, 'pdf')}
                                            className="hidden"
                                        />
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => document.getElementById('pdfFile')?.click()}
                                            className="flex items-center space-x-2"
                                        >
                                            <FileText className="w-4 h-4" />
                                            <span>{pdfFile ? pdfFile.name : 'Select PDF File'}</span>
                                        </Button>
                                    </div>
                                </div>

                                {/* Message */}
                                {message && (
                                    <div className={`p-3 rounded-md text-sm ${
                                        message.type === 'success'
                                            ? 'bg-green-50 text-green-700 border border-green-200'
                                            : 'bg-red-50 text-red-700 border border-red-200'
                                    }`}>
                                        {message.text}
                                    </div>
                                )}

                                {/* Submit Buttons */}
                                <div className="flex space-x-3">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={closePopup}
                                        className="flex-1"
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </Button>
                                    <Button
                                        type="submit"
                                        className="flex-1"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                Adding Story...
                                            </>
                                        ) : (
                                            <>
                                                <Upload className="w-4 h-4 mr-2" />
                                                Add Story
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
