type ToastProps = {
  message: string;
  type?: 'success' | 'error';
};

const Toast = ({ message, type = 'success' }: ToastProps) => (
  <div className={`rounded-2xl border px-4 py-3 text-sm ${type === 'success' ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/20 bg-rose-400/10 text-rose-200'}`}>
    {message}
  </div>
);

export default Toast;
