import Brand from './Brand'

export default function ScreenLoader({ label = 'Checking your session' }) {
  return (
    <div className="screen-loader">
      <Brand />
      <span className="screen-loader__ring" aria-hidden="true" />
      <p>{label}&hellip;</p>
    </div>
  )
}
