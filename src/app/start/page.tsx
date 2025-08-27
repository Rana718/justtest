"use client";
import { Button } from '@/components/ui/button';
import { Label } from '@radix-ui/react-label';
import { useState } from 'react'
import axios from 'axios';


const Expreinesvalue = ['0 year', '1-3 years', '3-5 years', '5+ years']
const Educationvalue = ['High School', 'Associate Degree', 'Bachelor’s Degree', 'Master’s Degree', 'Doctorate or higher']



function page() {
    const [Expreines, setExpreines] = useState('')
    const [isStudent, setIsStudent] = useState(false)
    const [education, setEducation] = useState('')
    const [name, setName] = useState('')
    const [resume, setResume] = useState('')
    const [loading, setLoading] = useState(false)


    const handlesumbit = async () => {
        setLoading(true);
        const res = await axios.post('/api', {
            name,
            expreines: Expreines,
            isStudent,
            education
        })

        if (res.data) {
            setResume(res.data.content)
            setLoading(false);
        }
        else {
            console.log('error');
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
            {!resume ? (
                <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8 relative overflow-hidden">
                    {/* Loading Overlay */}
                    {loading && (
                        <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-10">
                            <div className="text-center space-y-4">
                                <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent mx-auto"></div>
                                <p className="text-lg font-medium text-gray-700">Creating your resume...</p>
                                <p className="text-sm text-gray-500">This may take a few moments</p>
                            </div>
                        </div>
                    )}

                    <div className="mb-8 animate-fade-in">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">Resume Builder</h1>
                        <p className="text-gray-600">Answer a few questions to generate your personalized resume</p>
                    </div>

                    <div className="space-y-8">
                        {/* Name Input */}
                        <div className="space-y-3 animate-fade-in-delay-1">
                            <Label className="text-lg font-semibold text-gray-700">What's your name?</Label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all transform focus:scale-[1.02]"
                                disabled={loading}
                            />
                        </div>

                        {/* Experience Section */}
                        <div className="space-y-4 animate-fade-in-delay-2">
                            <Label className="text-lg font-semibold text-gray-700">How long have you been working?</Label>
                            <div className="grid grid-cols-2 gap-3">
                                {Expreinesvalue.map((item: string, index) => {
                                    return (
                                        <Button 
                                            key={item}
                                            onClick={() => setExpreines(item)}
                                            variant={Expreines === item ? "default" : "outline"}
                                            disabled={loading}
                                            className={`py-3 px-4 text-sm font-medium transition-all transform hover:scale-105 animate-fade-in-delay-${3 + index} ${
                                                Expreines === item 
                                                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                                                    : 'border-gray-300 hover:border-indigo-500 hover:text-indigo-600'
                                            }`}
                                        >
                                            {item}
                                        </Button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Student Status */}
                        {(Expreines === '0 year') && (
                            <div className="space-y-4 p-4 bg-blue-50 rounded-lg border border-blue-200 animate-slide-down">
                                <Label className="text-lg font-semibold text-gray-700">Are you a student?</Label>
                                <div className="flex gap-3">
                                    <Button 
                                        onClick={() => setIsStudent(true)}
                                        variant={isStudent ? "default" : "outline"}
                                        disabled={loading}
                                        className={`flex-1 py-3 transform hover:scale-105 transition-all ${
                                            isStudent 
                                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                                                : 'border-gray-300 hover:border-indigo-500 hover:text-indigo-600'
                                        }`}
                                    >
                                        Yes
                                    </Button>
                                    <Button 
                                        onClick={() => setIsStudent(false)}
                                        variant={!isStudent && Expreines === '0 year' ? "default" : "outline"}
                                        disabled={loading}
                                        className={`flex-1 py-3 transform hover:scale-105 transition-all ${
                                            !isStudent && Expreines === '0 year'
                                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                                                : 'border-gray-300 hover:border-indigo-500 hover:text-indigo-600'
                                        }`}
                                    >
                                        No
                                    </Button>
                                </div>
                            </div>
                        )}

                        {/* Education Section */}
                        <div className="space-y-4 animate-fade-in-delay-3">
                            <Label className="text-lg font-semibold text-gray-700">What is your highest level of education?</Label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {Educationvalue.map((item: string, index) => {
                                    return (
                                        <Button 
                                            key={item}
                                            onClick={() => setEducation(item)}
                                            variant={education === item ? "default" : "outline"}
                                            disabled={loading}
                                            className={`py-3 px-4 text-sm font-medium transition-all transform hover:scale-105 animate-fade-in-delay-${4 + index} ${
                                                education === item 
                                                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white' 
                                                    : 'border-gray-300 hover:border-indigo-500 hover:text-indigo-600'
                                            }`}
                                        >
                                            {item}
                                        </Button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6 animate-fade-in-delay-4">
                            <Button
                                onClick={handlesumbit}
                                disabled={!name.trim() || !Expreines || !education || loading}
                                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 relative"
                            >
                                {loading ? (
                                    <div className="flex items-center justify-center gap-3">
                                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                                        <span>Generating Resume...</span>
                                    </div>
                                ) : (
                                    "Generate Resume"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            ):(
                <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 animate-fade-in">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Generated Resume</h2>
                        <div className="w-full h-px bg-gray-300"></div>
                    </div>
                    <div className="prose prose-lg max-w-none animate-slide-up">
                        <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                            {resume}
                        </div>
                    </div>
                    <div className="mt-8 flex gap-4 animate-fade-in-delay-1">
                        <Button
                            onClick={() => setResume('')}
                            variant="outline"
                            className="border-gray-300 hover:border-indigo-500 hover:text-indigo-600 transform hover:scale-105 transition-all"
                        >
                            Start Over
                        </Button>
                        <Button
                            onClick={() => window.print()}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white transform hover:scale-105 transition-all"
                        >
                            Print Resume
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default page