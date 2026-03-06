import React from 'react';
import { useLocation } from 'react-router-dom';

function Testcomp() {
    // Accessing the state passed from the Surgeries component
    const location = useLocation();
    const data = location.state;

    // If no data is found, show a fallback message
    if (!data) {
        return <div className="text-center text-xl text-gray-500 mt-6">No data found</div>;
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-3xl font-bold text-blue-800 text-center mb-6">{data.title}</h2>

           
            <div className="flex justify-center mb-6">
                <img
                    src={data.imageUrl}
                    alt={data.title}
                    className="w-full max-w-lg h-64 object-cover rounded-lg shadow-lg"
                />
            </div>

            
            <div className="text-center mb-4">
                <p className="text-lg font-medium text-gray-700">
                    <span className="font-semibold">Discount:</span> {data.discount}
                </p>
            </div>

           
            <div className="text-center mb-6">
                <p className="text-lg text-gray-600">Learn more about this surgery and get a free consultation!</p>
            </div>

            
            <div className="text-center">
                <p className="text-sm text-gray-500">
                    For more details on the procedure or to book an appointment, feel free to contact us.
                </p>
            </div>
        </div>
    );
}

export default Testcomp;