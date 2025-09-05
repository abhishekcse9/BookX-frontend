import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Toaster, toast } from 'sonner'


export default function UploadBook() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)

    const [bookTitle, setBookTitle] = useState('')
    const [sellPrice, setSellPrice] = useState('')
    const [publication, setPublication] = useState('')
    const [edition, setEdition] = useState('')
    const [condition, setCondition] = useState('')
    const [originalPrice, setOriginalPrice] = useState('')
    const [location, setLocation] = useState('')
    const [category, setCategory] = useState('')
    const [image, setImage] = useState<File | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const token = localStorage.getItem('token')
            const userId = localStorage.getItem('userId')
            if (!token || !userId) {
                toast.error('User not logged in')
                return
            }

            const formData = new FormData()
            formData.append('bookTitle', bookTitle)
            if (sellPrice) formData.append('sellprice', sellPrice)
            if (publication) formData.append('publication', publication)
            if (edition) formData.append('edition', edition)
            if (condition) formData.append('condition', condition)
            if (originalPrice) formData.append('originalprice', originalPrice)
            if (location) formData.append('location', location)
            if (category) formData.append('category', category)
            if (image) formData.append('image', image)

            const res = await fetch(`http://localhost:8080/api/books/createBook/${userId}`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            })

            if (res.ok) {
                toast.success('Book uploaded successfully!')
                setBookTitle('')
                setSellPrice('')
                setPublication('')
                setEdition('')
                setCondition('')
                setOriginalPrice('')
                setLocation('')
                setCategory('')
                setImage(null)
                router.push('/books')
            } else {
                const err = await res.text()
                toast.error(`Upload failed: ${err}`)
            }
        } catch (error) {
            toast.error('Error uploading book')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex justify-center items-center">
            <Toaster position="top-right" richColors />

            <Card className="w-full max-w-lg shadow-lg rounded-2xl">
                <CardHeader>
                    <CardTitle className="text-xl font-semibold text-center">
                        Upload a New Book
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="bookTitle" className='mb-3'>Book Title</Label>
                                <Input
                                    id="bookTitle"
                                    value={bookTitle}
                                    onChange={(e) => setBookTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div>
                                <Label htmlFor="sellPrice" className='mb-3'>Sell Price</Label>
                                <Input
                                    id="sellPrice"
                                    type="number"
                                    value={sellPrice}
                                    onChange={(e) => setSellPrice(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="publication" className='mb-3'>Publication</Label>
                            <Input
                                id="publication"
                                value={publication}
                                onChange={(e) => setPublication(e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="edition" className='mb-3'>Edition</Label>
                            <Input
                                id="edition"
                                value={edition}
                                onChange={(e) => setEdition(e.target.value)}
                            />
                        </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="condition" className='mb-3'>Condition</Label>
                            <Input
                                id="condition"
                                value={condition}
                                onChange={(e) => setCondition(e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="originalPrice" className='mb-3'>Original Price</Label>
                            <Input
                                id="originalPrice"
                                type="number"
                                value={originalPrice}
                                onChange={(e) => setOriginalPrice(e.target.value)}
                            />
                        </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="location" className='mb-3'>Location</Label>
                            <Input
                                id="location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                            />
                        </div>

                        <div>
                            <Label htmlFor="category" className='mb-3'>Category</Label>
                            <Input
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            />
                        </div>
                        </div>


                        <div>
                            <Label htmlFor="image" className='mb-3'>Upload Image</Label>
                            <Input
                                id="image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImage(e.target.files?.[0] || null)}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? 'Uploading...' : 'Upload Book'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}