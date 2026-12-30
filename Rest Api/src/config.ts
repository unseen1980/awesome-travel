const parsedPort = Number(process.env.PORT);
export default {
  port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 3000,
};
