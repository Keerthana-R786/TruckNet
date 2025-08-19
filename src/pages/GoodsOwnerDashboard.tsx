import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PlusIcon,
  TruckIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  ClockIcon,
  CheckCircleIcon,
  EyeIcon,
} from '@heroicons/react/24/outline';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { useAuthStore } from '../store/authStore';
import { Job } from '../types';
import toast from 'react-hot-toast';

export const GoodsOwnerDashboard: React.FC = () => {
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    pickupLocation: '',
    dropoffLocation: '',
    budget: '',
    preferredDate: '',
  });

  // Mock data - in real app, this would come from your backend
  const myJobs: Job[] = [
    {
      id: '1',
      title: 'Office Equipment Transport',
      description: 'Moving computers and office furniture to new location',
      pickupLocation: 'Sector 15, Gurgaon',
      dropoffLocation: 'Cyber City, Gurgaon',
      budget: 5000,
      preferredDate: '2025-01-16',
      status: 'assigned',
      goodsOwnerId: user?.id || 'owner1',
      driverId: 'driver123',
      createdAt: '2025-01-10T10:00:00Z',
      updatedAt: '2025-01-10T11:30:00Z',
    },
    {
      id: '2',
      title: 'Raw Materials Delivery',
      description: 'Industrial raw materials for manufacturing',
      pickupLocation: 'Manesar, Haryana',
      dropoffLocation: 'Faridabad Industrial Area',
      budget: 8500,
      preferredDate: '2025-01-15',
      status: 'in_progress',
      goodsOwnerId: user?.id || 'owner1',
      driverId: 'driver456',
      createdAt: '2025-01-09T14:00:00Z',
      updatedAt: '2025-01-10T09:00:00Z',
    },
    {
      id: '3',
      title: 'Electronics Shipment',
      description: 'Consumer electronics for retail store',
      pickupLocation: 'Lajpat Nagar, Delhi',
      dropoffLocation: 'Karol Bagh, Delhi',
      budget: 3200,
      preferredDate: '2025-01-12',
      status: 'completed',
      goodsOwnerId: user?.id || 'owner1',
      driverId: 'driver789',
      createdAt: '2025-01-08T16:00:00Z',
      updatedAt: '2025-01-09T18:00:00Z',
    },
    {
      id: '4',
      title: 'Textile Products',
      description: 'Garments and fabric delivery',
      pickupLocation: 'Chandni Chowk, Delhi',
      dropoffLocation: 'Nehru Place, Delhi',
      budget: 2800,
      preferredDate: '2025-01-11',
      status: 'completed',
      goodsOwnerId: user?.id || 'owner1',
      driverId: 'driver101',
      createdAt: '2025-01-07T12:00:00Z',
      updatedAt: '2025-01-08T15:00:00Z',
    },
  ];

  const activeJobs = myJobs.filter(job => job.status !== 'completed');
  const completedJobs = myJobs.filter(job => job.status === 'completed');

  const stats = {
    totalSpent: 25600,
    totalJobs: myJobs.length,
    activeJobs: activeJobs.length,
    completedJobs: completedJobs.length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400 bg-green-400/10';
      case 'in_progress':
        return 'text-blue-400 bg-blue-400/10';
      case 'assigned':
        return 'text-yellow-400 bg-yellow-400/10';
      case 'unassigned':
        return 'text-gray-400 bg-gray-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'in_progress':
        return <TruckIcon className="h-4 w-4" />;
      case 'assigned':
        return <ClockIcon className="h-4 w-4" />;
      default:
        return <EyeIcon className="h-4 w-4" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.title || !formData.pickupLocation || !formData.dropoffLocation || !formData.budget) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In real app, make API call to create job
    console.log('Creating job:', formData);
    toast.success('Job posted successfully!');
    
    // Reset form and close modal
    setFormData({
      title: '',
      description: '',
      pickupLocation: '',
      dropoffLocation: '',
      budget: '',
      preferredDate: '',
    });
    setIsModalOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950/20 to-gray-950 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name}! 👋
            </h1>
            <p className="text-gray-400">Manage your shipments and track deliveries</p>
          </div>
          <div className="mt-4 md:mt-0">
            <Button onClick={() => setIsModalOpen(true)} className="flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Post New Job
            </Button>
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
                <div className="p-3 bg-blue-500/20 rounded-xl">
                  <CurrencyRupeeIcon className="h-6 w-6 text-blue-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Total Spent</p>
                  <p className="text-white text-xl font-bold">₹{stats.totalSpent.toLocaleString()}</p>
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
                <div className="p-3 bg-purple-500/20 rounded-xl">
                  <TruckIcon className="h-6 w-6 text-purple-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Total Jobs</p>
                  <p className="text-white text-xl font-bold">{stats.totalJobs}</p>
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
                  <ClockIcon className="h-6 w-6 text-yellow-400" />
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
                <div className="p-3 bg-green-500/20 rounded-xl">
                  <CheckCircleIcon className="h-6 w-6 text-green-400" />
                </div>
                <div className="ml-4">
                  <p className="text-gray-400 text-sm">Completed</p>
                  <p className="text-white text-xl font-bold">{stats.completedJobs}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-900/50 p-1 rounded-xl w-fit">
          <button
            onClick={() => setActiveTab('active')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'active'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Active Jobs ({activeJobs.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'completed'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Completed ({completedJobs.length})
          </button>
        </div>

        {/* Job Lists */}
        <div className="space-y-6">
          {activeTab === 'active' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6"
            >
              {activeJobs.map((job, index) => (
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
                            <p className="text-2xl font-bold text-blue-400">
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
                              Track Live
                            </Button>
                            <Button variant="ghost" size="sm">
                              Contact Driver
                            </Button>
                          </div>
                        )}
                        {job.status === 'assigned' && (
                          <Button variant="ghost" size="sm">
                            View Driver
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'completed' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6"
            >
              {completedJobs.map((job, index) => (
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
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-green-400 bg-green-400/10">
                                <CheckCircleIcon className="h-4 w-4" />
                                <span className="ml-1">Completed</span>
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
                          Completed: {new Date(job.updatedAt).toLocaleDateString()}
                        </div>
                      </div>

                      <div className="lg:ml-6 flex-shrink-0 mt-4 lg:mt-0">
                        <div className="flex space-x-2">
                          <Button variant="ghost" size="sm">
                            View Receipt
                          </Button>
                          <Button variant="secondary" size="sm">
                            Rate Driver
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Post Job Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Post New Job"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Job Title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Electronics Delivery"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe what needs to be transported..."
                rows={3}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-400 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
              />
            </div>

            <Input
              label="Pickup Location"
              type="text"
              name="pickupLocation"
              value={formData.pickupLocation}
              onChange={handleInputChange}
              placeholder="Enter pickup address"
              required
            />

            <Input
              label="Drop-off Location"
              type="text"
              name="dropoffLocation"
              value={formData.dropoffLocation}
              onChange={handleInputChange}
              placeholder="Enter drop-off address"
              required
            />

            <Input
              label="Budget (₹)"
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleInputChange}
              placeholder="Enter your budget"
              required
            />

            <Input
              label="Preferred Date"
              type="date"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleInputChange}
            />

            <div className="flex space-x-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setIsModalOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Post Job
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};