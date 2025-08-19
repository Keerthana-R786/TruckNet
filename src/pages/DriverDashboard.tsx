import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TruckIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  BellIcon,
  StarIcon,
} from '@heroicons/react/24/outline';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';
import { Job } from '../types';

export const DriverDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'available' | 'my-jobs'>('available');

  // Mock data - in real app, this would come from your backend
  const availableJobs: Job[] = [
    {
      id: '1',
      title: 'Electronics Delivery',
      description: 'Delivery of laptop and accessories',
      pickupLocation: 'Sector 62, Noida',
      dropoffLocation: 'Connaught Place, Delhi',
      budget: 2500,
      preferredDate: '2025-01-15',
      status: 'unassigned',
      goodsOwnerId: 'owner1',
      createdAt: '2025-01-10T10:00:00Z',
      updatedAt: '2025-01-10T10:00:00Z',
    },
    {
      id: '2',
      title: 'Furniture Transport',
      description: 'Moving household furniture',
      pickupLocation: 'Gurgaon, Haryana',
      dropoffLocation: 'Dwarka, Delhi',
      budget: 4000,
      preferredDate: '2025-01-16',
      status: 'unassigned',
      goodsOwnerId: 'owner2',
      createdAt: '2025-01-10T11:00:00Z',
      updatedAt: '2025-01-10T11:00:00Z',
    },
    {
      id: '3',
      title: 'Medical Supplies',
      description: 'Urgent delivery of medical equipment',
      pickupLocation: 'Karol Bagh, Delhi',
      dropoffLocation: 'Faridabad, Haryana',
      budget: 1800,
      preferredDate: '2025-01-14',
      status: 'unassigned',
      goodsOwnerId: 'owner3',
      createdAt: '2025-01-10T12:00:00Z',
      updatedAt: '2025-01-10T12:00:00Z',
    },
  ];

  const myJobs: Job[] = [
    {
      id: '4',
      title: 'Books Delivery',
      description: 'Educational books and materials',
      pickupLocation: 'Lajpat Nagar, Delhi',
      dropoffLocation: 'Rohini, Delhi',
      budget: 1200,
      preferredDate: '2025-01-13',
      status: 'in_progress',
      goodsOwnerId: 'owner4',
      driverId: user?.id,
      createdAt: '2025-01-09T14:00:00Z',
      updatedAt: '2025-01-10T09:00:00Z',
    },
    {
      id: '5',
      title: 'Grocery Items',
      description: 'Weekly grocery delivery',
      pickupLocation: 'Saket, Delhi',
      dropoffLocation: 'Greater Kailash, Delhi',
      budget: 800,
      preferredDate: '2025-01-12',
      status: 'completed',
      goodsOwnerId: 'owner5',
      driverId: user?.id,
      createdAt: '2025-01-08T16:00:00Z',
      updatedAt: '2025-01-09T18:00:00Z',
    },
  ];

  const stats = {
    totalEarnings: 45600,
    completedJobs: 23,
    activeJobs: 1,
    rating: 4.8,
  };

  const handleAcceptJob = (jobId: string) => {
    console.log('Accepting job:', jobId);
    // In real app, make API call to accept job
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'in_progress':
        return 'text-blue-400 bg-blue-400/10';
      case 'assigned':
        return 'text-yellow-400 bg-yellow-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'in_progress':
        return <ClockIcon className="h-4 w-4" />;
      default:
        return <TruckIcon className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950/20 to-gray-950 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-gray-400">Ready to make some deliveries today?</p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button className="flex items-center">
                <BellIcon className="h-5 w-5 mr-2" />
                Notifications (3)
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <div className="flex items-center">
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <CurrencyRupeeIcon className="h-6 w-6 text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Total Earnings</p>
                  <p className="text-white text-xl font-bold">₹{stats.totalEarnings.toLocaleString()}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <div className="flex items-center">
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <CheckCircleIcon className="h-6 w-6 text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Completed Jobs</p>
                  <p className="text-white text-xl font-bold">{stats.completedJobs}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <div className="flex items-center">
                <div className="p-3 bg-yellow-500/20 rounded-xl">
                  <TruckIcon className="h-6 w-6 text-yellow-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Active Jobs</p>
                  <p className="text-white text-xl font-bold">{stats.activeJobs}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <div className="flex items-center">
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <StarIcon className="h-6 w-6 text-purple-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Rating</p>
                  <p className="text-white text-xl font-bold">{stats.rating}/5</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-900/50 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'available'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Available Jobs ({availableJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('my-jobs')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'my-jobs'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            My Jobs ({myJobs.length})
          </button>
        </div>

        {/* Job Lists */}
        <div className="space-y-6">
          {activeTab === 'available' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6"
            >
              {availableJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:border-blue-500/50 transition-all cursor-pointer">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-white mb-2">
                              {job.title}
                            </h3>
                            <p className="text-gray-400 mb-4">{job.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-400">
                              ₹{job.budget.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center">
                            <MapPinIcon className="h-5 w-5 text-blue-400 mr-2" />
                            <div>
                              <p className="text-gray-400 text-sm">Pickup</p>
                              <p className="text-white">{job.pickupLocation}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <MapPinIcon className="h-5 w-5 text-cyan-400 mr-2" />
                            <div>
                              <p className="text-gray-400 text-sm">Drop-off</p>
                              <p className="text-white">{job.dropoffLocation}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center text-gray-400 text-sm mb-4">
                          <ClockIcon className="h-4 w-4 mr-2" />
                          Preferred Date: {new Date(job.preferredDate).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="lg:ml-6 flex-shrink-0">
                        <Button onClick={() => handleAcceptJob(job.id)}>
                          Accept Job
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'my-jobs' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6"
            >
              {myJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center mb-2">
                              <h3 className="text-xl font-semibold text-white mr-3">
                                {job.title}
                              </h3>
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                  job.status
                                )}`}
                              >
                                {getStatusIcon(job.status)}
                                <span className="ml-1 capitalize">
                                  {job.status.replace('_', ' ')}
                                </span>
                              </span>
                            </div>
                            <p className="text-gray-400 mb-4">{job.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-400">
                              ₹{job.budget.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex items-center">
                            <MapPinIcon className="h-5 w-5 text-blue-400 mr-2" />
                            <div>
                              <p className="text-gray-400 text-sm">Pickup</p>
                              <p className="text-white">{job.pickupLocation}</p>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <MapPinIcon className="h-5 w-5 text-cyan-400 mr-2" />
                            <div>
                              <p className="text-gray-400 text-sm">Drop-off</p>
                              <p className="text-white">{job.dropoffLocation}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center text-gray-400 text-sm">
                          <ClockIcon className="h-4 w-4 mr-2" />
                          Preferred Date: {new Date(job.preferredDate).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="lg:ml-6 flex-shrink-0 mt-4 lg:mt-0">
                        {job.status === 'in_progress' && (
                          <div className="flex space-x-2">
                            <Button variant="secondary" size="sm">
                              View Map
                            </Button>
                            <Button size="sm">
                              Mark Delivered
                            </Button>
                          </div>
                        )}
                        {job.status === 'completed' && (
                          <Button variant="ghost" size="sm">
                            View Details
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <Card>
            <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="secondary">
                <MapPinIcon className="h-5 w-5 mr-2" />
                View Nearby Jobs
              </Button>
              <Button variant="secondary">
                <TruckIcon className="h-5 w-5 mr-2" />
                Update Vehicle Info
              </Button>
              <Button variant="secondary">
                <StarIcon className="h-5 w-5 mr-2" />
                View Ratings
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};