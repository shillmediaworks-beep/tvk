import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShieldCheck, Download, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

function ApprovalsPage() {
  const [pendingMembers, setPendingMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { currentUser } = useAuth(); // Assuming token is managed by AuthContext

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8788';

  useEffect(() => {
    const fetchPendingMembers = async () => {
      try {
        // This assumes your AuthContext provides the token
        const token = currentUser?.stsTokenManager?.accessToken;
        if (!token) {
          setError('Authentication token not found.');
          setLoading(false);
          return;
        }

        const response = await fetch(`${apiBaseUrl}/api/members/pending`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch pending members');
        }
        const data = await response.json();
        setPendingMembers(data);
      } catch (err) {
        setError(err.message);
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingMembers();
  }, [currentUser, apiBaseUrl]);

  const handleApprove = async (memberId) => {
    try {
      const token = currentUser?.stsTokenManager?.accessToken;
      const response = await fetch(`${apiBaseUrl}/api/members/${memberId}/approve`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to approve member');
      }

      // Update the local state to reflect the approval
      setPendingMembers(prevMembers =>
        prevMembers.map(member =>
          member.id === memberId ? { ...member, status: 'approved' } : member
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDownloadIdCard = (memberId) => {
    // This would trigger a download from a specific endpoint
    const token = currentUser?.stsTokenManager?.accessToken;
    window.open(`${apiBaseUrl}/api/members/${memberId}/idcard?token=${token}`, '_blank');
  };

  if (loading) return <div className="p-4">Loading approvals...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div>
      <Header title="Pending Approvals" />
      <div className="p-4 space-y-6" onContextMenu={(e) => e.preventDefault()}>
        {/* Total Members Card */}
        <div className="bg-white p-4 shadow-md rounded-lg">
          <div className="flex items-center text-blue-600">
            <Users size={24} className="mr-3" />
            <h2 className="text-lg font-bold">மொத்த உறுப்பினர்கள் (Total Members)</h2>
          </div>
          <p className="text-3xl font-bold mt-2">13</p>
        </div>

        {pendingMembers.length === 0 ? (
          <p>No pending approvals.</p>
        ) : (
          <ul className="space-y-4">
            {pendingMembers.map(member => {
              const avatar = member.photo || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(member.name || member.id)}`;
              return (
                <Link key={member.id} to={`/approvals/${member.id}`} className="block hover:bg-gray-50">
                  <li className="p-4 bg-white shadow-md rounded-lg">
                    <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-start sm:items-center gap-4 w-full">
                        <img src={avatar} alt={member.name} className="w-20 h-20 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <p className="font-bold">{member.name}</p>
                          <p className="text-sm text-gray-600">{member.phone}</p>
                          {/* Additional details placed after photo (visible on mobile below the image and inline on larger screens) */}
                          <div className="text-sm text-gray-600 mt-1">
                            {member.district && <span>{member.district}</span>}
                            {member.assembly && <span className="mx-2">•</span>}
                            {member.assembly && <span>{member.assembly}</span>}
                          </div>
                          {member.voterId && <p className="text-xs text-gray-500 mt-1">Voter ID: {member.voterId}</p>}
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                        {member.status === 'pending' ? (
                          <button onClick={(e) => { e.preventDefault(); handleApprove(member.id); }} className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 flex items-center">
                            <ShieldCheck size={20} /> <span className="ml-1 hidden sm:inline">Approve</span>
                          </button>
                        ) : (
                          <button onClick={(e) => { e.preventDefault(); handleDownloadIdCard(member.id); }} className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 flex items-center">
                            <Download size={20} /> <span className="ml-1 hidden sm:inline">Download ID</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                </Link>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ApprovalsPage;