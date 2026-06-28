import React, {
  useState,
  useEffect,
} from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";
import axios from "axios";
import BASE_URL from "../../config/api";
import { toast } from "react-toastify";

function AdminUsers() {
  const [users, setUsers] =
    useState([]);

  const [search, setSearch] =
    useState("");

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/api/user/all`
      );

      if (response.data.success) {
        setUsers(
          response.data.users
        );
      }
    } catch (error) {
      console.log(error);

      toast.error(
        "Failed to fetch users"
      );
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete User
  const deleteUser = async (
    id
  ) => {
    try {
      const response =
        await axios.delete(
          `${BASE_URL}/api/user/delete/${id}`
        );

      if (
        response.data.success
      ) {
        toast.success(
          response.data.message
        );

        fetchUsers();
      }
    } catch (error) {
      console.log(error);

      toast.error(
        "Delete failed"
      );
    }
  };

  // Block / Unblock User
  const toggleStatus =
    async (id) => {
      try {
        const response =
          await axios.put(
            `${BASE_URL}/api/user/status/${id}`
          );

        if (
          response.data.success
        ) {
          toast.success(
            response.data.message
          );

          fetchUsers();
        }
      } catch (error) {
        console.log(error);

        toast.error(
          "Status update failed"
        );
      }
    };

  // Search Filter
  const filteredUsers =
    users.filter(
      (user) =>
        user.fullName
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.email
          ?.toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        user.mobile
          ?.includes(
            search
          )
    );

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <div className="admin-top">
          <h1>
            All Users (
            {
              filteredUsers.length
            }
            )
          </h1>

          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="admin-search"
          />
        </div>

        <div className="admin-users">
          {filteredUsers.length >
          0 ? (
            filteredUsers.map(
              (user) => (
                <div
                  className="admin-user-card"
                  key={
                    user._id
                  }
                >
                  <h3>
                    {
                      user.fullName
                    }
                  </h3>

                  <p>
                    Email:{" "}
                    {
                      user.email
                    }
                  </p>

                  <p>
                    Mobile:{" "}
                    {
                      user.mobile
                    }
                  </p>

                  <p>
                    Role:{" "}
                    {
                      user.role
                    }
                  </p>

                  <p>
                    Joined:{" "}
                    {new Date(
                      user.createdAt
                    ).toLocaleDateString()}
                  </p>

                  <p
                    className={
                      user.status ===
                      "Blocked"
                        ? "stock-red"
                        : "stock-green"
                    }
                  >
                    Status:{" "}
                    {
                      user.status
                    }
                  </p>

                  <div className="admin-btns">
                    <button
                      onClick={() =>
                        toggleStatus(
                          user._id
                        )
                      }
                    >
                      {user.status ===
                      "Blocked"
                        ? "Unblock"
                        : "Block"}
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteUser(
                          user._id
                        )
                      }
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            )
          ) : (
            <h2>
              No Users Found
            </h2>
          )}
        </div>
      </div>
    </section>
  );
}

export default AdminUsers;