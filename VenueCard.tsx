import { Venue } from '../store/slices/venueSlice';

interface VenueCardProps {
  venue: Venue;
  onClick: () => void;
}

export default function VenueCard({ venue, onClick }: VenueCardProps) {
  return (
    <div
      onClick={onClick}
      className="card cursor-pointer"
    >
      <div className="relative h-48">
        <img
          src={venue.images[0] || 'https://via.placeholder.com/400x300?text=Venue'}
          alt={venue.name}
          className="w-full h-full object-cover"
        />
        {venue.availableSlots > 0 && (
          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {venue.availableSlots} spots left
          </div>
        )}
        {!venue.isOpen && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Closed
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">{venue.name}</h3>
            <p className="text-sm text-gray-600">{venue.category}</p>
          </div>
          <div className="ml-2 flex items-center bg-yellow-100 px-2 py-1 rounded-lg">
            <span className="text-yellow-600 font-bold text-sm">★ {venue.rating}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{venue.description}</p>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{venue.distance ? `${venue.distance.toFixed(1)}km` : 'Nearby'}</span>
          </div>
          
          <div className="flex items-center">
            <span className="text-primary-600 font-bold">¥{venue.currentPrice}</span>
            <span className="text-gray-500 ml-1">/ person</span>
          </div>
        </div>

        {venue.tags && venue.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {venue.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
