import actions from './TodosActions';
import mutations from './TodosMutations';

export default ({
    state: {
        todos: [],
        nextId: 1,
    },
    actions,
    mutations,
});
