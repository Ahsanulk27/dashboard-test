import { GetServerSideProps } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import { User } from "../types/user";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.query;

  if (!id || Array.isArray(id)) {
    return { notFound: true };
  }

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!res.ok) {
      return { notFound: true };
    }
    const user = await res.json();
    return { props: { user } };
  } catch {
    return { notFound: true };
  }
};

export default function UserDetails({ user }: { user: User }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative">
      <div className="max-w-7xl mx-auto px-6 py-12 relative z-10">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Link href="/">
            <motion.button
              className="inline-flex items-center px-6 py-3 bg-white text-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Dashboard
            </motion.button>
          </Link>
        </motion.div>

        {/* User Profile Header */}
        <motion.div
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden mb-8"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-12">
            <div className="flex items-center space-x-6">
              <motion.div
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-blue-600"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                {user.name.charAt(0)}
              </motion.div>
              <div>
                <motion.h1
                  className="text-3xl font-bold text-white mb-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {user.name}
                </motion.h1>
                <motion.p
                  className="text-blue-100 text-lg"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  @{user.username}
                </motion.p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Information Cards */}
        <motion.div
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <svg
                  className="w-5 h-5 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800">
                Personal Information
              </h2>
            </motion.div>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-gray-500">Name</div>
                <div className="text-base text-gray-800">{user.name}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Username</div>
                <div className="text-base text-gray-800">@{user.username}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Email</div>
                <div className="text-base text-gray-800">{user.email}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Phone</div>
                <div className="text-base text-gray-800">{user.phone}</div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Website</div>
                <div className="text-base text-gray-800">
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 hover:underline"
                  >
                    {user.website}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
            variants={itemVariants}
            whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="flex items-center mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-800">Address</h2>
            </motion.div>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-gray-500">Street</div>
                <div className="text-base text-gray-800">
                  {user.address.street}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Suite</div>
                <div className="text-base text-gray-800">
                  {user.address.suite}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">City</div>
                <div className="text-base text-gray-800">
                  {user.address.city}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Zipcode</div>
                <div className="text-base text-gray-800">
                  {user.address.zipcode}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500">Geo Location</div>
                <div className="text-base text-gray-800">
                  {user.address.geo.lat}, {user.address.geo.lng}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Company */}
        <motion.div
          className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 mt-8"
          variants={itemVariants}
          whileHover={{ scale: 1.02, y: -4, transition: { duration: 0.2 } }}
        >
          <motion.div
            className="flex items-center mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <svg
                className="w-5 h-5 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-800">Company</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-500">Company Name</div>
              <div className="text-base text-gray-800">{user.company.name}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Catch Phrase</div>
              <div className="text-base text-gray-800">
                {user.company.catchPhrase}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Business</div>
              <div className="text-base text-gray-800">{user.company.bs}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
