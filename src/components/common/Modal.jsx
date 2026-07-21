const Modal = ({ title, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/40 px-4">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <div className="mt-4 text-slate-600">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
