# React Hooks Concpets

# UseState:
    UseState allows us to track the changes happening in the state 
    "state" refers to a piece of data that a React component needs to remember and manage over time. This data can change, and when it does, React will re-render the component to reflect the updated information.
    State can be variable or function or any kind of data

# UseEffect:
    UseEffect updates whenever something rerenders 
    the rerendering can be three types 
    1 --> Only for the initial render (empty dependency) ---> []
    2 --> whenever a particular element renders (dependency array values) ----> [count,result]
    3 --> whenever anything renders inlcuding initial and sub renders ----> Nothing as a dependecncy


# UseContext:
    UseContext is the Hook for passing the shared data to multiple components using the provider
    there are three ways to create a context
    1 -- > Create a useContext
    2 --> Create a Provider 
    3 --> and anycomponent can access the data in that provider through usecontext

# UseRef
    UseRef is the hook for modifying the mutuable values and accessing the DOM elements Directly
    it wont cause unneccessary renders it will only update on the particular renders


# UseReducer
    UseReducer is the hook for managing complex state logic 
    many states can be controlled by one hook

# UseMemo
    The useMemo hook in React is used to memoize, or cache, the result of a computationally expensive function, preventing it from recalculating on every render if its dependencies haven't changed. 

# useLayoutEffect: 
    Runs just before the screen updates.
    Useful when you need to measure or change layout instantly.

# useCallback: 
    Saves a function so it doesn’t get recreated on every render.
    Helps to avoid unnecessary re-renders of child components.

