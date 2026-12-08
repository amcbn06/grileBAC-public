#include <fstream>
#include <iostream>
#include <vector>
using namespace std;

ifstream fin("graf.in");
int n, m;
vector<int> v[101];                     // v[x] = lista vecinilor lui x

int main()
{
    int x, y;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        v[x].push_back(y);
        v[y].push_back(x);
    }
    for (int i = 1; i <= n; i++)
    {
        cout << i << ":";
        for (int k = 0; k < (int)v[i].size(); k++) cout << " " << v[i][k];
        cout << "\n";                   // gradul lui i = v[i].size()
    }
    return 0;
}
