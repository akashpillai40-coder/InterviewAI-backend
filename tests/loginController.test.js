const { loginUser } = require("../controllers/authController");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");

jest.mock("../models/User");
jest.mock("../utils/generateToken");

describe("loginUser Controller", () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {
        email: "akash@gmail.com",
        password: "123456",
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };

    jest.clearAllMocks();
  });

  test("should login successfully", async () => {
    const fakeUser = {
      _id: "123",
      name: "Akash",
      email: "akash@gmail.com",
      plan: "free",
      matchPassword: jest.fn().mockResolvedValue(true),
    };

    User.findOne.mockResolvedValue(fakeUser);
    generateToken.mockReturnValue("fake-token");

    await loginUser(req, res);

    expect(User.findOne).toHaveBeenCalledWith({
      email: "akash@gmail.com",
    });

    expect(fakeUser.matchPassword).toHaveBeenCalledWith("123456");

    expect(generateToken).toHaveBeenCalledWith("123");

    expect(res.json).toHaveBeenCalledWith({
      _id: "123",
      name: "Akash",
      email: "akash@gmail.com",
      plan: "free",
      token: "fake-token",
    });
  });

  test("should return 401 for invalid password", async () => {
    const fakeUser = {
      matchPassword: jest.fn().mockResolvedValue(false),
    };

    User.findOne.mockResolvedValue(fakeUser);

    await loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(401);

    expect(res.json).toHaveBeenCalledWith({
      message: "Invalid email or password",
    });
  });

  test("should return 401 if user is not found", async () => {
    User.findOne.mockResolvedValue(null);

    await loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(401);

    expect(res.json).toHaveBeenCalledWith({
      message: "Invalid email or password",
    });
  });

  test("should return 500 when database throws an error", async () => {
    User.findOne.mockRejectedValue(new Error("Database Error"));

    await loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(500);

    expect(res.json).toHaveBeenCalledWith({
      message: "Database Error",
    });
  });
});