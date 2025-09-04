import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { User } from "../types/user";

interface UserTableProps {
  users: User[];
}

const UserTable: React.FC<UserTableProps> = ({ users }) => {
  return (
    <div className="overflow-hidden">
      {/* Header */}
      <motion.div
        className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-white font-semibold text-sm uppercase tracking-wide">
            User
          </div>
          <div className="text-white font-semibold text-sm uppercase tracking-wide">
            Contact
          </div>
          <div className="text-white font-semibold text-sm uppercase tracking-wide">
            Phone
          </div>
          <div className="text-white font-semibold text-sm uppercase tracking-wide">
            Company
          </div>
        </div>
      </motion.div>

      {/* User Cards */}
      <div className="divide-y divide-gray-100">
        {users.map((user, index) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.01, y: -2 }}
            className="group"
          >
            <Link href={`/user?id=${user.id}`} className="block">
              <div className="px-6 py-5 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  {/* User Info */}
                  <div className="flex items-center space-x-3">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      {user.name.charAt(0)}
                    </motion.div>
                    <div>
                      <div className="text-gray-900 font-medium text-sm group-hover:text-blue-600 transition-colors">
                        {user.name}
                      </div>
                      <div className="text-gray-500 text-xs">
                        @{user.username}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="text-gray-700 text-sm truncate">
                    {user.email}
                  </div>

                  {/* Phone */}
                  <div className="text-gray-700 text-sm">{user.phone}</div>

                  {/* Company */}
                  <div className="text-gray-700 text-sm truncate">
                    {user.company.name}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UserTable;
