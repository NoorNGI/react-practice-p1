import LinkButton from './LinkButton';

function Error({ error, onGoBack }) {
  return (
    <div>
      <h1>Something went wrong 😢</h1>
      <p>{error?.data || error?.message || 'An unexpected error occurred'}</p>

      <LinkButton onClick={onGoBack}>&larr; Go back</LinkButton>
    </div>
  );
}

export default Error;
