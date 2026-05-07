const encodeUri = ({ value = "", id, name }: Config) => {
  if (id && name) {
    return encodeURIComponent(`{"id":${id},"name":"${name}"}`)
  }

  return encodeURI(value)
}

export default encodeUri

interface Config {
  value?: string
  id?: number
  name?: string
}
