export default function Error({children} : {children: React.ReactNode}) {
  return (
    <p className="text-center p-3 text-white font-bolt text-sm bg-red-500 uppercase">{children}</p>
  )
}
